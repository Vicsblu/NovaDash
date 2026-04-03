import { useState } from "react";
import { Search, Sun, Moon, Bell, X } from "lucide-react";
import { PulseDot, NotifIcon } from "./UI";
import { notifications } from "../data/mockData";

const PAGE_TITLES = {
  dashboard: "Dashboard",
  analytics: "Analytics",
  users: "Users",
  settings: "Settings",
};

export default function Header({ t, toggleTheme, mode, notifOpen, setNotifOpen, page }) {
  const [search, setSearch] = useState("");

  return (
    <header style={{
      height: 60, borderBottom: `1px solid ${t.border}`,
      background: t.surface, display: "flex", alignItems: "center",
      padding: "0 24px", gap: 16, flexShrink: 0,
      position: "sticky", top: 0, zIndex: 30,
    }}>
      {/* Page title */}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: t.text }}>{PAGE_TITLES[page]}</div>
      </div>

      {/* Search */}
      <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
        <Search size={14} color={t.textMuted} style={{ position: "absolute", left: 10 }} />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search..."
          style={{
            background: t.surfaceAlt, border: `1px solid ${t.border}`, borderRadius: 8,
            padding: "7px 12px 7px 30px", fontSize: 13, color: t.text, outline: "none",
            width: 200, transition: "border-color 0.15s",
          }}
          onFocus={e => (e.target.style.borderColor = t.accent)}
          onBlur={e  => (e.target.style.borderColor = t.border)}
        />
      </div>

      {/* Live indicator */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", background: t.successSoft, borderRadius: 8 }}>
        <PulseDot color={t.success} />
        <span style={{ fontSize: 11, fontWeight: 700, color: t.success }}>LIVE</span>
      </div>

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        style={{
          background: t.surfaceAlt, border: `1px solid ${t.border}`, borderRadius: 8,
          width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer", color: t.textSub, transition: "all 0.15s",
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = t.accent; e.currentTarget.style.color = t.accent; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.color = t.textSub; }}
      >
        {mode === "dark" ? <Sun size={15} /> : <Moon size={15} />}
      </button>

      {/* Notifications */}
      <div style={{ position: "relative" }}>
        <button
          onClick={() => setNotifOpen(o => !o)}
          style={{
            background: t.surfaceAlt, border: `1px solid ${t.border}`, borderRadius: 8,
            width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: t.textSub, position: "relative", transition: "all 0.15s",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = t.accent; e.currentTarget.style.color = t.accent; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.color = t.textSub; }}
        >
          <Bell size={15} />
          <span style={{
            position: "absolute", top: 6, right: 6, width: 7, height: 7,
            borderRadius: "50%", background: t.danger, border: `1.5px solid ${t.surface}`,
          }} />
        </button>

        {notifOpen && (
          <div style={{
            position: "absolute", top: "calc(100% + 8px)", right: 0, width: 320,
            background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14,
            boxShadow: t.shadowLg, zIndex: 100, overflow: "hidden",
            animation: "fadeSlideIn 0.15s ease-out",
          }}>
            <div style={{ padding: "14px 16px", borderBottom: `1px solid ${t.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: t.text }}>Notifications</span>
              <button onClick={() => setNotifOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: t.textMuted }}>
                <X size={14} />
              </button>
            </div>

            {notifications.map(n => (
              <div
                key={n.id}
                style={{ padding: "12px 16px", borderBottom: `1px solid ${t.borderSubtle}`, display: "flex", gap: 10, cursor: "pointer", transition: "background 0.1s" }}
                onMouseEnter={e => (e.currentTarget.style.background = t.surfaceHover)}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                <div style={{ marginTop: 1 }}><NotifIcon type={n.type} t={t} /></div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: t.text }}>{n.title}</div>
                  <div style={{ fontSize: 11, color: t.textMuted, marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{n.desc}</div>
                </div>
                <div style={{ fontSize: 10, color: t.textMuted, flexShrink: 0 }}>{n.time}</div>
              </div>
            ))}

            <div style={{ padding: "10px 16px", textAlign: "center" }}>
              <button style={{ fontSize: 12, color: t.accent, background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>
                View all notifications
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Avatar */}
      <div style={{
        width: 34, height: 34, borderRadius: "50%",
        background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
        display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
      }}>
        <span style={{ fontSize: 12, fontWeight: 800, color: "#fff" }}>VO</span>
      </div>
    </header>
  );
}
