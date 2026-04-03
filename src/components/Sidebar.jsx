import { LayoutDashboard, BarChart3, Users, Settings, ChevronLeft, ChevronRight, Zap } from "lucide-react";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "users",     label: "Users",     icon: Users },
  { id: "settings",  label: "Settings",  icon: Settings },
];

export default function Sidebar({ active, setActive, t, collapsed, setCollapsed }) {
  return (
    <aside style={{
      width: collapsed ? 64 : 220,
      flexShrink: 0,
      background: t.surface,
      borderRight: `1px solid ${t.border}`,
      display: "flex",
      flexDirection: "column",
      transition: "width 0.25s cubic-bezier(0.4,0,0.2,1)",
      overflow: "hidden",
      zIndex: 40,
    }}>
      {/* Logo */}
      <div style={{
        padding: collapsed ? "20px 0" : "20px 20px",
        display: "flex", alignItems: "center", gap: 10,
        justifyContent: collapsed ? "center" : "flex-start",
        borderBottom: `1px solid ${t.border}`,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 9,
          background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>
          <Zap size={16} color="#fff" fill="#fff" />
        </div>
        {!collapsed && (
          <span style={{ fontSize: 17, fontWeight: 800, color: t.text, letterSpacing: "-0.03em" }}>
            NovaDash
          </span>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 0" }}>
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => setActive(id)}
              style={{
                width: "calc(100% - 16px)",
                display: "flex", alignItems: "center",
                gap: 10, padding: collapsed ? "10px 0" : "10px 16px",
                justifyContent: collapsed ? "center" : "flex-start",
                background: isActive ? t.accentSoft : "transparent",
                border: "none", cursor: "pointer",
                color: isActive ? t.accent : t.textSub,
                fontSize: 13, fontWeight: isActive ? 700 : 500,
                borderRadius: 8, margin: "1px 8px",
                transition: "all 0.15s",
              }}
              onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = t.surfaceHover; e.currentTarget.style.color = t.text; } }}
              onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = t.textSub; } }}
            >
              <Icon size={17} strokeWidth={isActive ? 2.2 : 1.8} />
              {!collapsed && <span>{label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div style={{ padding: "12px 0", borderTop: `1px solid ${t.border}`, display: "flex", justifyContent: "center" }}>
        <button
          onClick={() => setCollapsed(c => !c)}
          style={{
            background: t.surfaceAlt, border: `1px solid ${t.border}`,
            borderRadius: 8, padding: "6px 10px", cursor: "pointer", color: t.textMuted,
            display: "flex", alignItems: "center", gap: 6, fontSize: 12,
          }}
        >
          {collapsed ? <ChevronRight size={14} /> : <><ChevronLeft size={14} /><span>Collapse</span></>}
        </button>
      </div>
    </aside>
  );
}
