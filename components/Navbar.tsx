"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

const NAV_LINKS = [
  { href: "/", label: "Ana Səhifə" },
  { href: "/groups", label: "Qruplar" },
  { href: "/jobs", label: "İş Elanları" },
  { href: "/events", label: "Tədbirlər" },
  { href: "/resources", label: "Resurslar" },
];

const WA_ICON = (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      if (user) checkAdmin(user.id);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
      if (session?.user) checkAdmin(session.user.id);
      else setIsAdmin(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  async function checkAdmin(userId: string) {
    const { data } = await supabase.from("admin_roles").select("level").eq("user_id", userId).single();
    setIsAdmin(!!data);
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <>
      <nav style={navStyle}>
        <Link href="/" style={logoStyle}>
          DWC<span style={{ color: "#FF6B35" }}>.</span>AZ
          <span style={logoSubStyle}>Community</span>
        </Link>

        {/* Desktop links */}
        <div style={linksStyle}>
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              style={{
                ...linkStyle,
                ...(pathname === href ? activeLinkStyle : {}),
              }}
            >
              {label}
            </Link>
          ))}
          {isAdmin && (
            <Link href="/admin" style={{ ...linkStyle, color: "#FF6B35", fontWeight: 700 }}>
              ⚙️ Admin
            </Link>
          )}
        </div>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Link href="/profile" style={profileBtnStyle}>
                {user.user_metadata?.name?.[0]?.toUpperCase() || "U"}
              </Link>
              <button onClick={handleSignOut} style={outBtnStyle}>Çıxış</button>
            </div>
          ) : (
            <Link href="/auth" style={authBtnStyle}>Giriş / Qeydiyyat</Link>
          )}
          <a
            href="https://chat.whatsapp.com/BNnTlyT8btR4ZhxKNMc6FN"
            target="_blank"
            rel="noopener noreferrer"
            style={waBtnStyle}
          >
            {WA_ICON} Qoşul
          </a>
          {/* Hamburger */}
          <button style={hamburgerStyle} onClick={() => setMobileOpen(o => !o)} aria-label="Menyu">
            <span style={{ display: "block", width: 20, height: 2, background: "#1A1A2E", borderRadius: 2, marginBottom: 5 }} />
            <span style={{ display: "block", width: 20, height: 2, background: "#1A1A2E", borderRadius: 2, marginBottom: 5 }} />
            <span style={{ display: "block", width: 20, height: 2, background: "#1A1A2E", borderRadius: 2 }} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={mobileMenuStyle}>
          {NAV_LINKS.map(({ href, label }) => (
            <Link key={href} href={href} style={mobileLinkStyle} onClick={() => setMobileOpen(false)}>
              {label}
            </Link>
          ))}
          {isAdmin && (
            <Link href="/admin" style={{ ...mobileLinkStyle, color: "#FF6B35" }} onClick={() => setMobileOpen(false)}>
              ⚙️ Admin Panel
            </Link>
          )}
          {!user && (
            <Link href="/auth" style={{ ...mobileLinkStyle, fontWeight: 700 }} onClick={() => setMobileOpen(false)}>
              Giriş / Qeydiyyat
            </Link>
          )}
        </div>
      )}
    </>
  );
}

// ── Styles ──────────────────────────────────────────────────────
const navStyle: React.CSSProperties = {
  position: "sticky", top: 0, zIndex: 200,
  background: "rgba(247,245,242,0.92)", backdropFilter: "blur(20px)",
  borderBottom: "1px solid rgba(26,26,46,0.08)",
  padding: "0 48px", display: "flex", alignItems: "center",
  justifyContent: "space-between", height: 66, gap: 16,
};
const logoStyle: React.CSSProperties = {
  fontFamily: "'Fraunces', serif", fontSize: 20, fontWeight: 900,
  color: "#1A1A2E", letterSpacing: "-0.02em", whiteSpace: "nowrap",
};
const logoSubStyle: React.CSSProperties = {
  fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 10, fontWeight: 600,
  letterSpacing: "0.1em", color: "rgba(26,26,46,0.32)", textTransform: "uppercase",
  marginLeft: 7, verticalAlign: "middle",
};
const linksStyle: React.CSSProperties = {
  display: "flex", alignItems: "center", gap: 2,
  "@media(max-width:768px)": { display: "none" },
} as React.CSSProperties;
const linkStyle: React.CSSProperties = {
  padding: "7px 12px", borderRadius: 10, fontSize: 13, fontWeight: 600,
  color: "rgba(26,26,46,0.55)", transition: "all 0.15s",
};
const activeLinkStyle: React.CSSProperties = {
  color: "#1A1A2E", background: "rgba(26,26,46,0.08)",
};
const waBtnStyle: React.CSSProperties = {
  display: "inline-flex", alignItems: "center", gap: 7,
  background: "#25D366", color: "#fff", padding: "8px 16px",
  borderRadius: 100, fontSize: 13, fontWeight: 600,
  boxShadow: "0 4px 14px rgba(37,211,102,0.28)",
};
const authBtnStyle: React.CSSProperties = {
  padding: "8px 14px", borderRadius: 10, fontSize: 13, fontWeight: 600,
  color: "#1A1A2E", background: "rgba(26,26,46,0.07)", border: "none",
};
const profileBtnStyle: React.CSSProperties = {
  width: 34, height: 34, borderRadius: "50%", background: "#FF6B35",
  color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
  fontSize: 13, fontWeight: 800,
};
const outBtnStyle: React.CSSProperties = {
  padding: "6px 12px", borderRadius: 8, fontSize: 12, fontWeight: 600,
  color: "rgba(26,26,46,0.5)", background: "transparent",
  border: "1px solid rgba(26,26,46,0.12)",
};
const hamburgerStyle: React.CSSProperties = {
  display: "none", flexDirection: "column", background: "transparent",
  border: "none", padding: 4, cursor: "pointer",
  "@media(max-width:768px)": { display: "flex" },
} as React.CSSProperties;
const mobileMenuStyle: React.CSSProperties = {
  position: "fixed", top: 66, left: 0, right: 0, zIndex: 199,
  background: "rgba(247,245,242,0.98)", backdropFilter: "blur(20px)",
  borderBottom: "1px solid rgba(26,26,46,0.1)",
  padding: "12px 20px", display: "flex", flexDirection: "column", gap: 4,
};
const mobileLinkStyle: React.CSSProperties = {
  padding: "12px 16px", borderRadius: 12, fontSize: 14,
  fontWeight: 600, color: "#1A1A2E",
};
