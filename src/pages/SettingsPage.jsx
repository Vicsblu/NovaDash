import { useState } from "react";
import { CheckCircle2, Sun, Moon } from "lucide-react";
import { Toggle } from "../components/UI";

export default function SettingsPage({ t, mode, toggleTheme }) {
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const sections = [
    {
      title: "Appearance",
      items: [
        {
          label: "Theme",
          desc: "Toggle between dark and light mode",
          action: (
            <button
              onClick={toggleTheme}
              style={{ padding: "6px 16px", borderRadius: 8, border: `1px solid ${t.border}`, background: t.surfaceAlt, color: t.text, cursor: "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}
            >
              {mode === "dark" ? <Sun size={13} /> : <Moon size={13} />}
              {mode === "dark" ? "Light Mode" : "Dark Mode"}
            </button>
          ),
        },
      ],
    },
    {
      title: "Account",
      items: [
        {
          label: "Display Name",
          desc: "Shown in your profile and emails",
          action: (
            <input
              defaultValue="Victor Oguntoyinbo"
              style={{ padding: "7px 12px", borderRadius: 8, border: `1px solid ${t.border}`, background: t.surfaceAlt, color: t.text, fontSize: 13, outline: "none", width: 200 }}
            />
          ),
        },
        {
          label: "Email Address",
          desc: "Your login and notification email",
          action: (
            <input
              defaultValue="victor@novadash.app"
              style={{ padding: "7px 12px", borderRadius: 8, border: `1px solid ${t.border}`, background: t.surfaceAlt, color: t.text, fontSize: 13, outline: "none", width: 200 }}
            />
          ),
        },
      ],
    },
    {
      title: "Notifications",
      items: [
        { label: "Weekly Digest",    desc: "Receive weekly analytics summary",    action: <Toggle t={t} defaultOn /> },
        { label: "Churn Alerts",     desc: "Get notified on user churn spikes",   action: <Toggle t={t} defaultOn /> },
        { label: "Milestone Alerts", desc: "Revenue and user milestones",         action: <Toggle t={t} />           },
      ],
    },
  ];

  return (
    <div style={{ padding: 24, maxWidth: 680 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {sections.map(section => (
          <div key={section.title} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, overflow: "hidden", boxShadow: t.shadow }}>
            <div style={{ padding: "14px 20px", borderBottom: `1px solid ${t.border}`, background: t.surfaceAlt }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: t.text }}>{section.title}</span>
            </div>
            {section.items.map((item, i) => (
              <div
                key={item.label}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: i < section.items.length - 1 ? `1px solid ${t.borderSubtle}` : "none" }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: t.text }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: t.textMuted, marginTop: 2 }}>{item.desc}</div>
                </div>
                {item.action}
              </div>
            ))}
          </div>
        ))}

        <button
          onClick={save}
          style={{ padding: "10px 24px", background: t.accent, border: "none", borderRadius: 9, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", alignSelf: "flex-start", transition: "all 0.15s", display: "flex", alignItems: "center", gap: 8 }}
          onMouseEnter={e => (e.currentTarget.style.background = t.accentHover)}
          onMouseLeave={e => (e.currentTarget.style.background = t.accent)}
        >
          {saved ? <><CheckCircle2 size={14} /> Saved!</> : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
