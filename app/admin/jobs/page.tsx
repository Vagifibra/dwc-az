"use client";
import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Job } from "@/types";

type Filter = "pending" | "active" | "rejected" | "all";

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filter, setFilter] = useState<Filter>("pending");
  const [loading, setLoading] = useState(true);
  const [counts, setCounts] = useState({ pending: 0, active: 0, rejected: 0 });
  const supabase = createClient();

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    let query = supabase.from("jobs").select("*").order("created_at", { ascending: false });
    if (filter !== "all") query = query.eq("status", filter);
    const { data } = await query;
    setJobs(data || []);
    setLoading(false);
  }, [filter]);

  const fetchCounts = useCallback(async () => {
    const [p, a, r] = await Promise.all([
      supabase.from("jobs").select("id", { count: "exact", head: true }).eq("status", "pending"),
      supabase.from("jobs").select("id", { count: "exact", head: true }).eq("status", "active"),
      supabase.from("jobs").select("id", { count: "exact", head: true }).eq("status", "rejected"),
    ]);
    setCounts({ pending: p.count ?? 0, active: a.count ?? 0, rejected: r.count ?? 0 });
  }, []);

  useEffect(() => { fetchJobs(); }, [fetchJobs]);
  useEffect(() => { fetchCounts(); }, [fetchCounts]);

  async function updateStatus(id: string, status: Job["status"]) {
    await supabase.from("jobs").update({ status }).eq("id", id);
    fetchJobs();
    fetchCounts();
  }

  async function deleteJob(id: string) {
    if (!confirm("Bu elanı silmək istədiyinizdən əminsiniz?")) return;
    await supabase.from("jobs").delete().eq("id", id);
    fetchJobs();
    fetchCounts();
  }

  const FILTERS: { key: Filter; label: string; count?: number }[] = [
    { key: "pending", label: "⏳ Gözləyən", count: counts.pending },
    { key: "active", label: "✅ Aktiv", count: counts.active },
    { key: "rejected", label: "❌ Rədd edilmiş", count: counts.rejected },
    { key: "all", label: "Hamısı" },
  ];

  return (
    <div style={{ padding: "36px 40px" }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={pageTitleStyle}>İş Elanları</h1>
        <p style={descStyle}>Elanları təsdiq edin, rədd edin və ya silin</p>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {FILTERS.map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            style={{
              ...filterBtnStyle,
              ...(filter === f.key ? activeFilterStyle : {}),
            }}
          >
            {f.label}
            {f.count !== undefined && (
              <span style={{ ...countBadgeStyle, background: filter === f.key ? "rgba(255,255,255,0.25)" : "rgba(26,26,46,0.08)" }}>
                {f.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Jobs Table */}
      {loading ? (
        <div style={loadingStyle}>Yüklənir...</div>
      ) : jobs.length === 0 ? (
        <div style={emptyStyle}>Bu kateqoriyada elan yoxdur</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {jobs.map(job => (
            <div key={job.id} style={jobCardStyle}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                  <div style={{ fontSize: 15, fontWeight: 800 }}>{job.title}</div>
                  <span style={statusBadge(job.status)}>{JOB_STATUS_LABELS[job.status]}</span>
                </div>
                <div style={{ fontSize: 13, color: "rgba(26,26,46,0.5)", marginBottom: 8 }}>
                  {job.company} · {job.category} · {job.mode} · {job.type}
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#1A1A2E" }}>{job.salary}</div>
                <div style={{ fontSize: 12, color: "rgba(26,26,46,0.35)", marginTop: 4 }}>
                  Əlaqə: {job.contact_email} · {new Date(job.created_at).toLocaleDateString("az")}
                </div>
                {job.tags?.length > 0 && (
                  <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 8 }}>
                    {job.tags.map(t => (
                      <span key={t} style={tagStyle}>{t}</span>
                    ))}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
                {job.status === "pending" && (
                  <>
                    <button onClick={() => updateStatus(job.id, "active")} style={approveBtnStyle}>
                      ✓ Təsdiqlə
                    </button>
                    <button onClick={() => updateStatus(job.id, "rejected")} style={rejectBtnStyle}>
                      ✗ Rədd et
                    </button>
                  </>
                )}
                {job.status === "active" && (
                  <button onClick={() => updateStatus(job.id, "rejected")} style={rejectBtnStyle}>
                    Deaktiv et
                  </button>
                )}
                {job.status === "rejected" && (
                  <button onClick={() => updateStatus(job.id, "active")} style={approveBtnStyle}>
                    Aktivləşdir
                  </button>
                )}
                <button onClick={() => deleteJob(job.id)} style={deleteBtnStyle}>
                  🗑 Sil
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const JOB_STATUS_LABELS: Record<Job["status"], string> = {
  pending: "Gözləyir",
  active: "Aktiv",
  rejected: "Rədd edildi",
};

function statusBadge(status: Job["status"]): React.CSSProperties {
  const colors: Record<string, [string, string]> = {
    pending: ["rgba(247,151,30,0.12)", "#F7971E"],
    active: ["rgba(17,153,142,0.12)", "#11998E"],
    rejected: ["rgba(252,70,107,0.12)", "#FC466B"],
  };
  const [bg, color] = colors[status];
  return { fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 6, background: bg, color };
}

const pageTitleStyle: React.CSSProperties = { fontFamily: "'Fraunces', serif", fontSize: 28, fontWeight: 900, letterSpacing: "-0.02em" };
const descStyle: React.CSSProperties = { fontSize: 13, color: "rgba(26,26,46,0.4)", marginTop: 4 };
const filterBtnStyle: React.CSSProperties = { display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 10, border: "1.5px solid rgba(26,26,46,0.1)", background: "#fff", fontSize: 13, fontWeight: 600, color: "rgba(26,26,46,0.55)", cursor: "pointer" };
const activeFilterStyle: React.CSSProperties = { background: "#1A1A2E", color: "#fff", borderColor: "#1A1A2E" };
const countBadgeStyle: React.CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", width: 20, height: 20, borderRadius: "50%", fontSize: 11, fontWeight: 700 };
const jobCardStyle: React.CSSProperties = { background: "#fff", borderRadius: 16, padding: "20px 24px", border: "1px solid rgba(26,26,46,0.07)", display: "flex", gap: 16, alignItems: "flex-start", boxShadow: "0 2px 10px rgba(26,26,46,0.04)" };
const tagStyle: React.CSSProperties = { fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 6, background: "rgba(26,26,46,0.06)", color: "rgba(26,26,46,0.5)" };
const approveBtnStyle: React.CSSProperties = { padding: "8px 16px", background: "rgba(17,153,142,0.1)", color: "#11998E", border: "1px solid rgba(17,153,142,0.2)", borderRadius: 10, fontSize: 12, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" };
const rejectBtnStyle: React.CSSProperties = { padding: "8px 16px", background: "rgba(252,70,107,0.08)", color: "#FC466B", border: "1px solid rgba(252,70,107,0.15)", borderRadius: 10, fontSize: 12, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" };
const deleteBtnStyle: React.CSSProperties = { padding: "8px 16px", background: "transparent", color: "rgba(26,26,46,0.35)", border: "1px solid rgba(26,26,46,0.1)", borderRadius: 10, fontSize: 12, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" };
const loadingStyle: React.CSSProperties = { textAlign: "center", padding: "60px 0", fontSize: 14, color: "rgba(26,26,46,0.4)" };
const emptyStyle: React.CSSProperties = { textAlign: "center", padding: "60px 0", fontSize: 14, color: "rgba(26,26,46,0.35)" };
