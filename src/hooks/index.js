import { useState, useEffect, useCallback } from "react";
import { themes } from "../data/theme";

// ── useTheme: persists dark/light preference to localStorage
export function useTheme() {
  const [mode, setMode] = useState(
    () => localStorage.getItem("novadash-theme") || "dark"
  );

  const toggle = useCallback(() => {
    setMode((m) => {
      const next = m === "dark" ? "light" : "dark";
      localStorage.setItem("novadash-theme", next);
      return next;
    });
  }, []);

  return { mode, theme: themes[mode], toggle };
}

// ── useMetrics: live-updating KPI metrics
export function useMetrics() {
  const [metrics, setMetrics] = useState({
    totalUsers:  28_741,
    activeUsers: 17_203,
    revenue:     84_392,
    convRate:    3.87,
    changes: {
      totalUsers:  12.4,
      activeUsers:  8.1,
      revenue:     21.3,
      convRate:    -1.2,
    },
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        ...prev,
        totalUsers:  prev.totalUsers  + Math.floor(Math.random() * 5),
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 3 - 1),
        revenue:     prev.revenue     + Math.floor(Math.random() * 200 - 50),
        convRate:   +(prev.convRate   + (Math.random() * 0.1 - 0.05)).toFixed(2),
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return metrics;
}

// ── usePagination: slice data into pages
export function usePagination(data, pageSize = 8) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(data.length / pageSize);
  const paginated  = data.slice((page - 1) * pageSize, page * pageSize);

  // reset to page 1 when data changes (e.g. search/filter)
  useEffect(() => { setPage(1); }, [data.length]);

  return { page, setPage, totalPages, paginated };
}
