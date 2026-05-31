import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Admin Dashboard" };

async function getStats(supabase: ReturnType<typeof createClient>) {
  const [members, jobs, pendingJobs, events, subscribers, registrations] = await Promise.all([
    supabase.from("users").select("id", { count: "exact", head: true }),
    supabase.from("jobs").select("id", { count: "exact", head: true }).eq("status", "active"),
    supabase.from("jobs").select("id", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("events").select("id", { count: "exact", head: true }),
    supabase.from("newsletter_subscribers").select("id", { count: "exact", head: true }).eq("active", true),
    supabase.from("event_registrations").select("id", { count: "exact", head: true }),
  ]);
  return {
    members: members.count ?? 0,
    activeJobs: jobs.count ?? 0,
    pendingJobs: pendingJobs.count ?? 0,
    events: events.count ?? 0,
    subscribers: subscribers.count ?? 0,
    registrations: registrations.count ?? 0,
  };
}

export default async function AdminDashboard() {
  const supabase = createClient();
  const stats = await getStats(supabase);

  // Son gözləyən elanlar
  const { data: pendingJobs } = await supabase
    .from("jobs")
    .select("id, title, company, category, created_at")
    .eq("status", "pending")
    .order("created_at", { ascending: false })
    .limit(5);

  // Son qeydiyyatlar
  const { data: recentRegs } = await supabase
    .from("event_registrations")
    .select("id, name, email, created_at, events(title)")
    .order("created_at", { ascending: false })
    .limit(5);

  const STAT_CARDS = [
    { label: "Üzv", value: stats.members, icon: "👥", color: "#667EEA", note: "Qeydiyyatdan keçmiş" },
    { label: "Aktiv Elan", value: stats.activeJobs, icon: "💼", color: "#11998E", note: "Yayımlanmış" },
    { label: "Gözləyən Elan", value: stats.pendingJobs, icon: "⏳", color: "#F7971E", note: "Təsdiq gözləyir", alert: stats.pendingJobs > 0 },
    { label: "Abunəçi", value: stats.subscribers, icon: "📬", color: "#F953C6", note: "Newsletter" },
    { label: "Tədbir", value: stats.events, icon: "🎯", color: "#FC466B", note: "Aktiv tədbirlər" },
    { label: "Qeydiyyat", value: stats.registrations, icon: "✅", color: "#4FACFE", note: "Tədbirlərə" },
  ];

  return (
    <div style={{ padding: "36px 40px" }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={pageTitleStyle}>Dashboard</h1>
        <p style={pageDescStyle}>DWC.AZ community ümumi görünüşü</p>
      </div>

      {/* Stats Grid */}
      <div style={statsGridStyle}>
        {STAT_CARDS.map(s => (
          <div key={s.label} style={{ ...statCardStyle, borderTop: `3px solid ${s.color}` }}>
            {s.alert && (
              <div style={alertDotStyle} />
            )}
            <div style={{ fontSize: 28, marginBottom: 10 }}>{s.icon}</div>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: 36, fontWeight: 900, lineHeight: 1, letterSpacing: "-0.02em", marginBottom: 4 }}>
              {s.value}
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1A1A2E" }}>{s.label}</div>
            <div style={{ fontSize: 11, color: "rgba(26,26,46,0.4)", marginTop: 2 }}>{s.note}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 32 }}>
        {/* Pending Jobs */}
        <div style={tableCardStyle}>
          <div style={tableHeaderStyle}>
            <div>
              <div style={tableTitle}>Gözləyən Elanlar</div>
              {stats.pendingJobs > 0 && (
                <div style={{ fontSize: 12, color: "#F7971E", fontWeight: 600 }}>
                  {stats.pendingJobs} elan təsdiq gözləyir
                </div>
              )}
            </div>
            <a href="/admin/jobs" style={seeAllStyle}>Hamısı →</a>
          </div>
          {pendingJobs && pendingJobs.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {pendingJobs.map(job => (
                <div key={job.id} style={rowStyle}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{job.title}</div>
                    <div style={{ fontSize: 12, color: "rgba(26,26,46,0.45)" }}>{job.company}</div>
                  </div>
                  <span style={pendingBadgeStyle}>{job.category}</span>
                </div>
              ))}
            </div>
          ) : (
            <div style={emptyStyle}>Gözləyən elan yoxdur ✓</div>
          )}
        </div>

        {/* Recent Registrations */}
        <div style={tableCardStyle}>
          <div style={tableHeaderStyle}>
            <div style={tableTitle}>Son Qeydiyyatlar</div>
            <a href="/admin/events" style={seeAllStyle}>Hamısı →</a>
          </div>
          {recentRegs && recentRegs.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {recentRegs.map((reg: any) => (
                <div key={reg.id} style={rowStyle}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{reg.name}</div>
                    <div style={{ fontSize: 12, color: "rgba(26,26,46,0.45)" }}>{reg.events?.title || "—"}</div>
                  </div>
                  <span style={{ fontSize: 11, color: "rgba(26,26,46,0.35)", whiteSpace: "nowrap" }}>
                    {new Date(reg.created_at).toLocaleDateString("az")}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div style={emptyStyle}>Hələ qeydiyyat yoxdur</div>
          )}
        </div>
      </div>
    </div>
  );
}

const pageTitleStyle: React.CSSProperties = { fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 900, letterSpacing: "-0.02em" };
const pageDescStyle: React.CSSProperties = { fontSize: 14, color: "rgba(26,26,46,0.45)", marginTop: 4 };
const statsGridStyle: React.CSSProperties = { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 };
const statCardStyle: React.CSSProperties = { background: "#fff", borderRadius: 18, padding: "22px", border: "1px solid rgba(26,26,46,0.07)", position: "relative", boxShadow: "0 2px 12px rgba(26,26,46,0.04)" };
const alertDotStyle: React.CSSProperties = { position: "absolute", top: 14, right: 14, width: 8, height: 8, borderRadius: "50%", background: "#F7971E", boxShadow: "0 0 8px rgba(247,151,30,0.5)" };
const tableCardStyle: React.CSSProperties = { background: "#fff", borderRadius: 18, padding: 24, border: "1px solid rgba(26,26,46,0.07)", boxShadow: "0 2px 12px rgba(26,26,46,0.04)" };
const tableHeaderStyle: React.CSSProperties = { display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 };
const tableTitle: React.CSSProperties = { fontSize: 16, fontWeight: 800, letterSpacing: "-0.01em" };
const seeAllStyle: React.CSSProperties = { fontSize: 12, fontWeight: 700, color: "#FF6B35" };
const rowStyle: React.CSSProperties = { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", background: "#FAFAF9", borderRadius: 10 };
const pendingBadgeStyle: React.CSSProperties = { fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 6, background: "rgba(247,151,30,0.1)", color: "#F7971E" };
const emptyStyle: React.CSSProperties = { textAlign: "center", padding: "32px 0", fontSize: 13, color: "rgba(26,26,46,0.35)" };
