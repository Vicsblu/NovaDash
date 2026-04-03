import { useState, useEffect } from "react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { Users, UserCheck, DollarSign, Percent, Clock } from "lucide-react";
import { MetricCard, ChartCard, ChartTooltip, Skeleton } from "../components/UI";
import { useMetrics } from "../hooks";
import { generateUserGrowth, generateRevenueData, segmentData, activityFeed } from "../data/mockData";

export default function DashboardPage({ t }) {
  const metrics = useMetrics();
  const [userGrowth]   = useState(generateUserGrowth);
  const [revenueData]  = useState(generateRevenueData);
  const [loading, setLoading] = useState(true);
  const [chartRange, setChartRange] = useState("12M");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const metricCards = [
    { icon: Users,      label: "Total Users",      value: metrics.totalUsers,  change: metrics.changes.totalUsers,  color: t.accent  },
    { icon: UserCheck,  label: "Active Users",      value: metrics.activeUsers, change: metrics.changes.activeUsers, color: t.success },
    { icon: DollarSign, label: "Monthly Revenue",   value: metrics.revenue,     prefix: "$", change: metrics.changes.revenue, color: "#8b5cf6" },
    { icon: Percent,    label: "Conversion Rate",   value: metrics.convRate,    suffix: "%", change: metrics.changes.convRate, color: t.warning },
  ];

  const ranges = ["7D", "30D", "3M", "12M"];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, padding: 24 }}>
      {/* KPI cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
        {metricCards.map(c => <MetricCard key={c.label} {...c} t={t} loading={loading} />)}
      </div>

      {/* User growth + Segment pie */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
        <ChartCard
          title="User Growth"
          subtitle="Total vs active users over time"
          t={t}
          action={
            <div style={{ display: "flex", gap: 4 }}>
              {ranges.map(r => (
                <button
                  key={r}
                  onClick={() => setChartRange(r)}
                  style={{
                    padding: "4px 10px", borderRadius: 6, fontSize: 11, fontWeight: 600,
                    background: chartRange === r ? t.accentSoft : "transparent",
                    color: chartRange === r ? t.accent : t.textMuted,
                    border: `1px solid ${chartRange === r ? t.accent : t.border}`,
                    cursor: "pointer", transition: "all 0.15s",
                  }}
                >{r}</button>
              ))}
            </div>
          }
        >
          {loading ? <Skeleton h={200} t={t} /> : (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={userGrowth} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="usersGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0}   />
                  </linearGradient>
                  <linearGradient id="activeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor={t.success} stopOpacity={0.15} />
                    <stop offset="100%" stopColor={t.success} stopOpacity={0}    />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={t.chartGrid} strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<ChartTooltip t={t} />} />
                <Area type="monotone" dataKey="users"  name="Total Users"  stroke="#6366f1" strokeWidth={2}   fill="url(#usersGrad)" dot={false} activeDot={{ r: 4, fill: "#6366f1"  }} />
                <Area type="monotone" dataKey="active" name="Active Users" stroke={t.success} strokeWidth={2} fill="url(#activeGrad)" dot={false} activeDot={{ r: 4, fill: t.success }} />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </ChartCard>

        <ChartCard title="User Segments" subtitle="Distribution by plan type" t={t}>
          {loading ? <Skeleton h={200} t={t} /> : (
            <>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={segmentData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" strokeWidth={0}>
                    {segmentData.map(entry => <Cell key={entry.name} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: t.surfaceAlt, border: `1px solid ${t.border}`, borderRadius: 8, fontSize: 12, color: t.text }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 4 }}>
                {segmentData.map(s => (
                  <div key={s.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 8, height: 8, borderRadius: 2, background: s.color, display: "inline-block" }} />
                      <span style={{ fontSize: 12, color: t.textSub }}>{s.name}</span>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: t.text }}>{s.value}%</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </ChartCard>
      </div>

      {/* Revenue bar chart + Activity feed */}
      <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 16 }}>
        <ChartCard title="Revenue This Week" subtitle="Daily revenue vs target" t={t}>
          {loading ? <Skeleton h={200} t={t} /> : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={revenueData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }} barGap={4}>
                <CartesianGrid stroke={t.chartGrid} strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<ChartTooltip t={t} prefix="$" />} />
                <Bar dataKey="revenue" name="Revenue" fill="#6366f1"  radius={[5, 5, 0, 0]} maxBarSize={36} />
                <Bar dataKey="target"  name="Target"  fill={t.border} radius={[5, 5, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </ChartCard>

        <ChartCard title="Activity Feed" subtitle="Real-time user actions" t={t}>
          <div style={{ display: "flex", flexDirection: "column", gap: 0, maxHeight: 240, overflowY: "auto" }}>
            {activityFeed.map((a, i) => (
              <div
                key={a.id}
                style={{
                  display: "flex", gap: 10, padding: "10px 0", alignItems: "flex-start",
                  borderBottom: i < activityFeed.length - 1 ? `1px solid ${t.borderSubtle}` : "none",
                }}
              >
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: t.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontSize: 10, fontWeight: 800, color: t.accent }}>{a.user.charAt(0)}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, color: t.text }}>
                    <span style={{ fontWeight: 700 }}>{a.user}</span>
                    <span style={{ color: t.textSub }}> {a.action}</span>
                  </div>
                  <div style={{ fontSize: 10, color: t.textMuted, marginTop: 2, display: "flex", alignItems: "center", gap: 4 }}>
                    <Clock size={9} />{a.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
