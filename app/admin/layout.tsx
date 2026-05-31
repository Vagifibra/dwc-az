import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

const ADMIN_LINKS = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/jobs", label: "İş Elanları", icon: "💼" },
  { href: "/admin/events", label: "Tədbirlər", icon: "🎯" },
  { href: "/admin/members", label: "Üzvlər", icon: "👥" },
  { href: "/admin/resources", label: "Resurslar", icon: "📚" },
  { href: "/admin/newsletter", label: "Newsletter", icon: "📬" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/auth?next=/admin");

  const { data: adminRole } = await supabase
    .from("admin_roles")
    .select("level")
    .eq("user_id", user.id)
    .single();

  if (!adminRole) redirect("/?error=unauthorized");

  const { data: userData } = await supabase
    .from("users")
    .select("name, email")
    .eq("id", user.id)
    .single();

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F7F5F2" }}>
      {/* Sidebar */}
      <aside style={sidebarStyle}>
        <div style={{ padding: "28px 24px 20px" }}>
          <Link href="/" style={logoStyle}>
            DWC<span style={{ color: "#FF6B35" }}>.</span>AZ
          </Link>
          <div style={adminBadgeStyle}>
            {adminRole.level === "super" ? "⚡ Super Admin" : "✏️ Editor"}
          </div>
        </div>

        <nav style={{ padding: "0 12px", flex: 1 }}>
          {ADMIN_LINKS.map(({ href, label, icon }) => (
            <Link key={href} href={href} style={navLinkStyle}>
              <span style={{ fontSize: 16 }}>{icon}</span>
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div style={userSectionStyle}>
          <div style={avatarStyle}>{userData?.name?.[0]?.toUpperCase() || "A"}</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>{userData?.name}</div>
            <div style={{ fontSize: 11, color: "rgba(26,26,46,0.4)" }}>{userData?.email}</div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, overflow: "auto" }}>
        {children}
      </main>
    </div>
  );
}

const sidebarStyle: React.CSSProperties = {
  width: 240, background: "#fff", borderRight: "1px solid rgba(26,26,46,0.08)",
  display: "flex", flexDirection: "column", position: "sticky", top: 0,
  height: "100vh", flexShrink: 0,
};
const logoStyle: React.CSSProperties = {
  fontFamily: "'Fraunces', serif", fontSize: 18, fontWeight: 900,
  color: "#1A1A2E", letterSpacing: "-0.02em",
};
const adminBadgeStyle: React.CSSProperties = {
  fontSize: 11, fontWeight: 700, color: "#FF6B35",
  background: "rgba(255,107,53,0.1)", padding: "3px 8px",
  borderRadius: 6, display: "inline-block", marginTop: 6,
};
const navLinkStyle: React.CSSProperties = {
  display: "flex", alignItems: "center", gap: 10,
  padding: "10px 12px", borderRadius: 10, marginBottom: 2,
  fontSize: 13, fontWeight: 600, color: "rgba(26,26,46,0.6)",
  transition: "all 0.15s",
};
const userSectionStyle: React.CSSProperties = {
  padding: "16px 20px", borderTop: "1px solid rgba(26,26,46,0.08)",
  display: "flex", alignItems: "center", gap: 10,
};
const avatarStyle: React.CSSProperties = {
  width: 32, height: 32, borderRadius: "50%", background: "#FF6B35",
  color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
  fontSize: 13, fontWeight: 800, flexShrink: 0,
};
