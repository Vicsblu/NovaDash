import { useState, useEffect } from "react";
import { useTheme } from "./hooks";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import DashboardPage from "./pages/DashboardPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import UsersPage from "./pages/UsersPage";
import SettingsPage from "./pages/SettingsPage";

export default function NovaDash() {
  const { mode, theme: t, toggle } = useTheme();
  const [page, setPage]             = useState("dashboard");
  const [collapsed, setCollapsed]   = useState(false);
  const [notifOpen, setNotifOpen]   = useState(false);

  // Close notification panel on outside click
  useEffect(() => {
    const handler = () => setNotifOpen(false);
    if (notifOpen) setTimeout(() => window.addEventListener("click", handler), 0);
    return () => window.removeEventListener("click", handler);
  }, [notifOpen]);

  return (
    <>
      {/* Global style injection: body bg + scrollbar theming */}
      <style>{`
        body { background: ${t.bg}; color: ${t.text}; }
        ::-webkit-scrollbar-thumb { background: ${t.border}; }
        select option { background: ${t.surface}; color: ${t.text}; }
      `}</style>

      <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: t.bg }}>
        <Sidebar
          active={page}
          setActive={setPage}
          t={t}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />

        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <Header
            t={t}
            toggleTheme={toggle}
            mode={mode}
            notifOpen={notifOpen}
            setNotifOpen={setNotifOpen}
            page={page}
          />

          <main style={{ flex: 1, overflowY: "auto" }}>
            {page === "dashboard" && <DashboardPage t={t} />}
            {page === "analytics" && <AnalyticsPage t={t} />}
            {page === "users"     && <UsersPage     t={t} />}
            {page === "settings"  && <SettingsPage  t={t} mode={mode} toggleTheme={toggle} />}
          </main>
        </div>
      </div>
    </>
  );
}
