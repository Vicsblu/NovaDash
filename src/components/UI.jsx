import { TrendingUp, TrendingDown, CheckCircle2, AlertCircle, Info } from "lucide-react";

// ── Animated pulse dot (used for LIVE indicator)
export function PulseDot({ color }) {
  return (
    <span style={{ position: "relative", display: "inline-flex", width: 8, height: 8 }}>
      <span style={{
        position: "absolute", inset: 0, borderRadius: "50%", background: color,
        animation: "pulse-ring 1.5s ease-out infinite", opacity: 0.5,
      }} />
      <span style={{ borderRadius: "50%", width: 8, height: 8, background: color, display: "block" }} />
    </span>
  );
}

// ── Skeleton shimmer placeholder
export function Skeleton({ w = "100%", h = 16, radius = 6, t }) {
  return (
    <div style={{
      width: w, height: h, borderRadius: radius,
      background: t.border,
      animation: "skeleton-shimmer 1.5s ease-in-out infinite alternate",
    }} />
  );
}

// ── KPI metric card
export function MetricCard({ icon: Icon, label, value, change, prefix = "", suffix = "", color, t, loading }) {
  const up = change >= 0;
  return (
    <div
      style={{
        background: t.surface, border: `1px solid ${t.border}`, borderRadius: 16,
        padding: "20px 24px", boxShadow: t.shadow,
        transition: "transform 0.2s, box-shadow 0.2s", cursor: "default",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = t.shadowLg; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = t.shadow; }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: t.textMuted, textTransform: "uppercase", letterSpacing: "0.08em" }}>
            {label}
          </span>

          {loading
            ? <Skeleton h={32} w="60%" t={t} />
            : <span style={{ fontSize: 28, fontWeight: 700, color: t.text, fontFamily: "'DM Mono', monospace", letterSpacing: "-0.02em", lineHeight: 1 }}>
                {prefix}{typeof value === "number" ? value.toLocaleString() : value}{suffix}
              </span>
          }

          {loading
            ? <Skeleton h={14} w="40%" t={t} />
            : <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                {up ? <TrendingUp size={13} color={t.success} /> : <TrendingDown size={13} color={t.danger} />}
                <span style={{ fontSize: 12, fontWeight: 600, color: up ? t.success : t.danger }}>
                  {up ? "+" : ""}{change}%
                </span>
                <span style={{ fontSize: 12, color: t.textMuted }}>vs last month</span>
              </div>
          }
        </div>

        <div style={{ width: 44, height: 44, borderRadius: 12, background: color + "18", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Icon size={20} color={color} strokeWidth={1.8} />
        </div>
      </div>
    </div>
  );
}

// ── Chart card wrapper
export function ChartCard({ title, subtitle, children, action, t }) {
  return (
    <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24, boxShadow: t.shadow, height: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: t.text }}>{title}</div>
          {subtitle && <div style={{ fontSize: 12, color: t.textMuted, marginTop: 2 }}>{subtitle}</div>}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

// ── Custom recharts tooltip
export function ChartTooltip({ active, payload, label, t, prefix = "", suffix = "" }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: t.surfaceAlt, border: `1px solid ${t.border}`, borderRadius: 10, padding: "10px 14px", boxShadow: t.shadowLg }}>
      <div style={{ fontSize: 11, color: t.textMuted, marginBottom: 6, fontWeight: 600 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: t.text, fontWeight: 600 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: p.color, display: "inline-block" }} />
          {p.name}: {prefix}{p.value?.toLocaleString()}{suffix}
        </div>
      ))}
    </div>
  );
}

// ── Generic pill badge
export function Badge({ label, color, bg }) {
  return (
    <span style={{ padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 600, color, background: bg, whiteSpace: "nowrap" }}>
      {label}
    </span>
  );
}

// ── Status badge helper
export function StatusBadge({ status, t }) {
  const map = {
    Active:   { color: t.success,   bg: t.successSoft },
    Inactive: { color: t.textMuted, bg: t.border       },
    Churned:  { color: t.danger,    bg: t.dangerSoft   },
    Trial:    { color: t.warning,   bg: t.warningSoft  },
  };
  const s = map[status] || map.Active;
  return <Badge label={status} color={s.color} bg={s.bg} />;
}

// ── Plan badge helper
export function PlanBadge({ plan, t }) {
  const map = {
    Enterprise: { color: t.accent,  bg: t.accentSoft },
    Pro:        { color: "#8b5cf6", bg: "rgba(139,92,246,0.12)" },
    Starter:    { color: t.info,    bg: t.infoSoft   },
    Free:       { color: t.textSub, bg: t.surfaceAlt },
  };
  const s = map[plan] || map.Free;
  return <Badge label={plan} color={s.color} bg={s.bg} />;
}

// ── Notification type icon
export function NotifIcon({ type, t }) {
  const map = {
    success: { Icon: CheckCircle2, color: t.success },
    warning: { Icon: AlertCircle,  color: t.warning },
    error:   { Icon: AlertCircle,  color: t.danger  },
    info:    { Icon: Info,         color: t.info    },
  };
  const { Icon, color } = map[type] || map.info;
  return <Icon size={16} color={color} />;
}

// ── Toggle switch
export function Toggle({ t, defaultOn = false }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      onClick={() => setOn(v => !v)}
      style={{
        width: 42, height: 24, borderRadius: 12, border: "none", cursor: "pointer",
        background: on ? t.accent : t.border,
        position: "relative", transition: "background 0.2s", flexShrink: 0,
      }}
    >
      <span style={{
        position: "absolute", top: 3, left: on ? 21 : 3, width: 18, height: 18,
        borderRadius: "50%", background: "#fff", transition: "left 0.2s",
      }} />
    </button>
  );
}

// useState needs to be imported for Toggle
import { useState } from "react";
