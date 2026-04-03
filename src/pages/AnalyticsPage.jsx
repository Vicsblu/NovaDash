import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { ChartCard, ChartTooltip } from "../components/UI";
import { generateUserGrowth, generateRevenueData } from "../data/mockData";

export default function AnalyticsPage({ t }) {
  const [userGrowth]  = useState(generateUserGrowth);
  const [revenueData] = useState(generateRevenueData);

  const statCards = [
    { label: "Avg Session Duration", value: "4m 32s", change: "+12%",  color: t.success },
    { label: "Bounce Rate",          value: "22.4%",  change: "-3.1%", color: t.danger  },
    { label: "Pages / Session",      value: "6.8",    change: "+0.9",  color: t.accent  },
  ];

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Top two charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <ChartCard title="Monthly Active Users" subtitle="Last 12 months trend" t={t}>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={userGrowth} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="auGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0}   />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={t.chartGrid} strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<ChartTooltip t={t} />} />
              <Area type="monotone" dataKey="active" name="Active Users" stroke="#8b5cf6" strokeWidth={2.5} fill="url(#auGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Revenue Breakdown" subtitle="This week's performance" t={t}>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={revenueData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <CartesianGrid stroke={t.chartGrid} strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<ChartTooltip t={t} prefix="$" />} />
              <Bar dataKey="revenue" name="Revenue" fill="#6366f1" radius={[6, 6, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Stat mini-cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        {statCards.map(s => (
          <div key={s.label} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, padding: "20px 24px", boxShadow: t.shadow }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: t.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>
              {s.label}
            </div>
            <div style={{ fontSize: 26, fontWeight: 700, color: t.text, letterSpacing: "-0.02em" }}>{s.value}</div>
            <div style={{ fontSize: 12, color: s.color, marginTop: 6, fontWeight: 600 }}>{s.change} vs last period</div>
          </div>
        ))}
      </div>

      {/* Combined line chart */}
      <ChartCard title="User Growth vs Revenue" subtitle="Correlation over the last year" t={t}>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={userGrowth} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
            <CartesianGrid stroke={t.chartGrid} strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<ChartTooltip t={t} />} />
            <Legend wrapperStyle={{ fontSize: 12, color: t.textMuted }} />
            <Line type="monotone" dataKey="users"  name="Total Users"  stroke="#6366f1" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="active" name="Active Users" stroke={t.success} strokeWidth={2} dot={false} strokeDasharray="5 3" />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
