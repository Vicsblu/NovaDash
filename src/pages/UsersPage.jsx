import { useState, useMemo } from "react";
import { Search, Filter, Download, ChevronUp, ChevronDown, ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { StatusBadge, PlanBadge } from "../components/UI";
import { usePagination } from "../hooks";
import { USERS_DATA } from "../data/mockData";

const PLANS    = ["All", "Enterprise", "Pro", "Starter", "Free"];
const STATUSES = ["All", "Active", "Inactive", "Churned", "Trial"];

const COLS = [
  { key: "name",    label: "User"     },
  { key: "plan",    label: "Plan"     },
  { key: "status",  label: "Status"   },
  { key: "revenue", label: "Revenue"  },
  { key: "sessions",label: "Sessions" },
  { key: "joined",  label: "Joined"   },
];

export default function UsersPage({ t }) {
  const [search,       setSearch]       = useState("");
  const [planFilter,   setPlanFilter]   = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortKey,      setSortKey]      = useState("name");
  const [sortDir,      setSortDir]      = useState("asc");

  const filtered = useMemo(() => {
    let d = USERS_DATA;
    if (search)              d = d.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()) || u.id.toLowerCase().includes(search.toLowerCase()));
    if (planFilter   !== "All") d = d.filter(u => u.plan   === planFilter);
    if (statusFilter !== "All") d = d.filter(u => u.status === statusFilter);

    d = [...d].sort((a, b) => {
      let av = a[sortKey], bv = b[sortKey];
      if (sortKey === "revenue") { av = parseFloat(av.replace("$", "")); bv = parseFloat(bv.replace("$", "")); }
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ?  1 : -1;
      return 0;
    });
    return d;
  }, [search, planFilter, statusFilter, sortKey, sortDir]);

  const { page, setPage, totalPages, paginated } = usePagination(filtered, 8);

  const handleSort = key => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  };

  const exportCSV = () => {
    const cols = ["id", "name", "email", "plan", "status", "revenue", "joined", "sessions"];
    const rows = filtered.map(u => cols.map(c => `"${u[c]}"`).join(","));
    const csv  = [cols.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href = url; a.download = "novadash-users.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  const SortIcon = ({ k }) => {
    if (sortKey !== k) return <ChevronUp size={11} color={t.textMuted} style={{ opacity: 0.4 }} />;
    return sortDir === "asc" ? <ChevronUp size={11} color={t.accent} /> : <ChevronDown size={11} color={t.accent} />;
  };

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Controls */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        {/* Search */}
        <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
          <Search size={13} color={t.textMuted} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search users..."
            style={{ width: "100%", padding: "8px 12px 8px 30px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, fontSize: 13, color: t.text, outline: "none" }}
            onFocus={e => (e.target.style.borderColor = t.accent)}
            onBlur={e  => (e.target.style.borderColor = t.border)}
          />
        </div>

        {/* Dropdowns */}
        {[
          { label: "Plan",   opts: PLANS,    val: planFilter,   set: setPlanFilter   },
          { label: "Status", opts: STATUSES, val: statusFilter, set: setStatusFilter },
        ].map(f => (
          <div key={f.label} style={{ position: "relative" }}>
            <Filter size={12} color={t.textMuted} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
            <select
              value={f.val}
              onChange={e => { f.set(e.target.value); setPage(1); }}
              style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, padding: "8px 32px 8px 28px", fontSize: 13, color: t.text, cursor: "pointer", outline: "none", appearance: "none" }}
            >
              {f.opts.map(o => <option key={o} value={o}>{f.label}: {o}</option>)}
            </select>
          </div>
        ))}

        {/* Export */}
        <button
          onClick={exportCSV}
          style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", background: t.accentSoft, border: `1px solid ${t.accent}`, borderRadius: 8, color: t.accent, fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.15s" }}
          onMouseEnter={e => (e.currentTarget.style.background = t.accentSoftHover)}
          onMouseLeave={e => (e.currentTarget.style.background = t.accentSoft)}
        >
          <Download size={13} /> Export CSV
        </button>

        <span style={{ fontSize: 12, color: t.textMuted }}>{filtered.length} results</span>
      </div>

      {/* Table */}
      <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, boxShadow: t.shadow, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${t.border}` }}>
                {COLS.map(c => (
                  <th
                    key={c.key}
                    onClick={() => handleSort(c.key)}
                    style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 700, color: t.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", cursor: "pointer", whiteSpace: "nowrap", userSelect: "none", background: t.surfaceAlt }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      {c.label} <SortIcon k={c.key} />
                    </div>
                  </th>
                ))}
                <th style={{ padding: "12px 16px", background: t.surfaceAlt }} />
              </tr>
            </thead>
            <tbody>
              {paginated.map(u => (
                <tr
                  key={u.id}
                  style={{ borderBottom: `1px solid ${t.borderSubtle}`, transition: "background 0.1s", cursor: "pointer" }}
                  onMouseEnter={e => (e.currentTarget.style.background = t.surfaceHover)}
                  onMouseLeave={e => (e.currentTarget.style.background = "")}
                >
                  {/* User cell */}
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 30, height: 30, borderRadius: "50%", background: t.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <span style={{ fontSize: 11, fontWeight: 800, color: t.accent }}>{u.name.charAt(0)}</span>
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: t.text }}>{u.name}</div>
                        <div style={{ fontSize: 11, color: t.textMuted }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "12px 16px" }}><PlanBadge   plan={u.plan}     t={t} /></td>
                  <td style={{ padding: "12px 16px" }}><StatusBadge status={u.status} t={t} /></td>
                  <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 600, color: t.text, fontFamily: "'DM Mono', monospace" }}>{u.revenue}</td>
                  <td style={{ padding: "12px 16px", fontSize: 13, color: t.textSub }}>{u.sessions.toLocaleString()}</td>
                  <td style={{ padding: "12px 16px", fontSize: 12, color: t.textMuted }}>{u.joined}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <button style={{ background: "none", border: "none", cursor: "pointer", color: t.textMuted, padding: 4 }}>
                      <MoreHorizontal size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", borderTop: `1px solid ${t.border}` }}>
          <span style={{ fontSize: 12, color: t.textMuted }}>
            Page {page} of {totalPages} · {filtered.length} users
          </span>
          <div style={{ display: "flex", gap: 4 }}>
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              style={{ padding: "6px 10px", background: t.surfaceAlt, border: `1px solid ${t.border}`, borderRadius: 6, cursor: page === 1 ? "not-allowed" : "pointer", color: page === 1 ? t.textMuted : t.text, fontSize: 12, opacity: page === 1 ? 0.5 : 1 }}
            >
              <ChevronLeft size={13} />
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const p = Math.max(1, Math.min(page - 2, totalPages - 4)) + i;
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  style={{ padding: "6px 10px", borderRadius: 6, fontSize: 12, fontWeight: p === page ? 700 : 400, background: p === page ? t.accentSoft : t.surfaceAlt, border: `1px solid ${p === page ? t.accent : t.border}`, color: p === page ? t.accent : t.text, cursor: "pointer" }}
                >{p}</button>
              );
            })}

            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              style={{ padding: "6px 10px", background: t.surfaceAlt, border: `1px solid ${t.border}`, borderRadius: 6, cursor: page === totalPages ? "not-allowed" : "pointer", color: page === totalPages ? t.textMuted : t.text, fontSize: 12, opacity: page === totalPages ? 0.5 : 1 }}
            >
              <ChevronRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
