import { useState } from "react";
import Link from "next/link";
 
const MOCK_USER = {
  name: "Vagif İbrahimov",
  email: "vagif@markup.az",
  bio: "Marketinq mütəxəssisi və community builder.",
  linkedin: "linkedin.com/in/vagif",
  joined: "28 May 2025",
  groups: ["Marketinq", "Startup", "AI"],
};
 
const MY_JOBS = [
  { id:"1", title:"Senior SMM Mütəxəssisi", company:"Markup Agency", status:"active", date:"25 May 2025" },
  { id:"2", title:"Marketing Manager", company:"Tech Startup", status:"pending", date:"20 May 2025" },
];
 
const MY_EVENTS = [
  { id:"1", title:"Marketinq Meetup #12", date:"15 İyun 2025", location:"Impact Hub Bakı" },
  { id:"2", title:"AI Tools Masterclass", date:"6 İyul 2025", location:"Online" },
];
 
type Tab = "profile" | "jobs" | "events";
 
export default function ProfilePage() {
  const [tab, setTab] = useState<Tab>("profile");
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(MOCK_USER);
  const [saved, setSaved] = useState(false);
 
  function set(k: string, v: string) { setForm(f => ({ ...f, [k]: v })); }
 
  function handleSave() {
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 2000);
  }
 
  const STATUS_STYLE: Record<string, React.CSSProperties> = {
    active: { background:"rgba(17,153,142,0.1)", color:"#11998E" },
    pending: { background:"rgba(247,151,30,0.1)", color:"#F7971E" },
    rejected: { background:"rgba(252,70,107,0.08)", color:"#FC466B" },
  };
  const STATUS_LABEL: Record<string, string> = { active:"Aktiv", pending:"Gözləyir", rejected:"Rədd edildi" };
 
  return (
    <div style={{ minHeight:"100vh", background:"#F7F5F2", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
 
      {/* NAV */}
      <nav style={{ position:"sticky", top:0, zIndex:100, background:"rgba(247,245,242,0.92)", backdropFilter:"blur(20px)", borderBottom:"1px solid rgba(26,26,46,0.08)", padding:"0 48px", display:"flex", alignItems:"center", justifyContent:"space-between", height:66 }}>
        <Link href="/" style={{ fontFamily:"'Fraunces',serif", fontSize:20, fontWeight:900, color:"#1A1A2E", letterSpacing:"-0.02em" }}>
          DWC<span style={{ color:"#FF6B35" }}>.</span>AZ
          <span style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:10, fontWeight:600, letterSpacing:"0.1em", color:"rgba(26,26,46,0.32)", textTransform:"uppercase", marginLeft:7 }}>Community</span>
        </Link>
        <div style={{ display:"flex", gap:8 }}>
          <Link href="/jobs" style={navLinkStyle}>İş Elanları</Link>
          <Link href="/events" style={navLinkStyle}>Tədbirlər</Link>
          <Link href="/submit-job" style={{ ...navLinkStyle, background:"rgba(255,107,53,0.1)", color:"#FF6B35" }}>+ Elan Yerləşdir</Link>
        </div>
      </nav>
 
      <div style={{ maxWidth:1000, margin:"0 auto", padding:"48px 48px 80px" }}>
 
        {/* Profile Header */}
        <div style={headerCardStyle}>
          <div style={{ display:"flex", alignItems:"center", gap:20, flex:1 }}>
            <div style={avatarStyle}>{form.name[0]}</div>
            <div>
              <div style={{ fontFamily:"'Fraunces',serif", fontSize:24, fontWeight:900, letterSpacing:"-0.02em" }}>{form.name}</div>
              <div style={{ fontSize:14, color:"rgba(26,26,46,0.45)", marginTop:2 }}>{form.email}</div>
              <div style={{ fontSize:12, color:"rgba(26,26,46,0.35)", marginTop:4 }}>Community üzvü · {form.joined}-dən</div>
            </div>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            {saved && <span style={{ fontSize:13, color:"#11998E", fontWeight:600, display:"flex", alignItems:"center", gap:5 }}>✓ Saxlandı</span>}
            <button style={editBtnStyle} onClick={() => editing ? handleSave() : setEditing(true)}>
              {editing ? "✓ Saxla" : "✏️ Redaktə et"}
            </button>
          </div>
        </div>
 
        {/* Groups */}
        <div style={{ display:"flex", gap:8, marginBottom:28, flexWrap:"wrap" }}>
          {form.groups.map(g => (
            <span key={g} style={{ fontSize:12, fontWeight:600, padding:"5px 12px", borderRadius:100, background:"rgba(255,107,53,0.1)", color:"#FF6B35", border:"1px solid rgba(255,107,53,0.2)" }}>{g}</span>
          ))}
          <Link href="/groups" style={{ fontSize:12, fontWeight:600, padding:"5px 12px", borderRadius:100, background:"rgba(26,26,46,0.05)", color:"rgba(26,26,46,0.4)", border:"1px solid rgba(26,26,46,0.1)" }}>
            + Qrupa qoşul
          </Link>
        </div>
 
        {/* Tabs */}
        <div style={{ display:"flex", gap:6, background:"rgba(26,26,46,0.06)", padding:4, borderRadius:12, marginBottom:24, width:"fit-content" }}>
          {[["profile","👤 Profil"],["jobs","💼 Elanlarım"],["events","🎯 Tədbirlərim"]].map(([v,l]) => (
            <button key={v} style={{ ...tabBtnStyle, ...(tab===v ? activeTabStyle : {}) }} onClick={()=>setTab(v as Tab)}>{l}</button>
          ))}
        </div>
 
        {/* Profile Tab */}
        {tab === "profile" && (
          <div style={cardStyle}>
            <div style={{ fontSize:15, fontWeight:800, marginBottom:20 }}>Şəxsi Məlumatlar</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              <Field label="Ad Soyad">
                <input style={{ ...inputStyle, background: editing?"#fff":"#FAFAF9" }} value={form.name} onChange={e=>set("name",e.target.value)} readOnly={!editing} />
              </Field>
              <Field label="Email">
                <input style={{ ...inputStyle, background:"#FAFAF9", color:"rgba(26,26,46,0.5)" }} value={form.email} readOnly />
              </Field>
              <Field label="LinkedIn">
                <input style={{ ...inputStyle, background: editing?"#fff":"#FAFAF9" }} value={form.linkedin} onChange={e=>set("linkedin",e.target.value)} placeholder="linkedin.com/in/sizin-profil" readOnly={!editing} />
              </Field>
              <Field label="Üzvlük tarixi">
                <input style={{ ...inputStyle, background:"#FAFAF9", color:"rgba(26,26,46,0.5)" }} value={form.joined} readOnly />
              </Field>
            </div>
            <div style={{ marginTop:16 }}>
              <Field label="Bio">
                <textarea style={{ ...inputStyle, minHeight:90, resize:"vertical", background: editing?"#fff":"#FAFAF9" }} value={form.bio} onChange={e=>set("bio",e.target.value)} placeholder="Özünüz haqqında qısa məlumat..." readOnly={!editing} />
              </Field>
            </div>
            {!editing && (
              <div style={{ marginTop:16, padding:"14px 16px", background:"rgba(255,107,53,0.06)", border:"1px solid rgba(255,107,53,0.15)", borderRadius:12, fontSize:13, color:"rgba(26,26,46,0.55)" }}>
                Məlumatlarınızı yeniləmək üçün <strong style={{ color:"#FF6B35" }}>Redaktə et</strong> düyməsinə basın.
              </div>
            )}
          </div>
        )}
 
        {/* Jobs Tab */}
        {tab === "jobs" && (
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
              <div style={{ fontSize:14, color:"rgba(26,26,46,0.5)" }}>{MY_JOBS.length} elan yerləşdirmisiniз</div>
              <Link href="/submit-job" style={{ display:"inline-flex", alignItems:"center", gap:6, padding:"9px 18px", background:"#1A1A2E", color:"#fff", borderRadius:12, fontSize:13, fontWeight:700 }}>
                + Yeni Elan
              </Link>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {MY_JOBS.map(j => (
                <div key={j.id} style={{ ...cardStyle, display:"flex", alignItems:"center", gap:16 }}>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:14, fontWeight:800, marginBottom:3 }}>{j.title}</div>
                    <div style={{ fontSize:12, color:"rgba(26,26,46,0.45)" }}>{j.company} · {j.date}</div>
                  </div>
                  <span style={{ fontSize:11, fontWeight:700, padding:"4px 10px", borderRadius:7, ...STATUS_STYLE[j.status] }}>
                    {STATUS_LABEL[j.status]}
                  </span>
                </div>
              ))}
            </div>
            {MY_JOBS.length === 0 && (
              <div style={{ textAlign:"center", padding:"48px 0", color:"rgba(26,26,46,0.35)", fontSize:14 }}>
                Hələ elan yerləşdirməmisiniz.<br/>
                <Link href="/submit-job" style={{ color:"#FF6B35", fontWeight:700, marginTop:8, display:"inline-block" }}>İlk elanı yerləşdir →</Link>
              </div>
            )}
          </div>
        )}
 
        {/* Events Tab */}
        {tab === "events" && (
          <div>
            <div style={{ fontSize:14, color:"rgba(26,26,46,0.5)", marginBottom:16 }}>{MY_EVENTS.length} tədbirə qeydiyyatdan keçmisiniz</div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {MY_EVENTS.map(ev => (
                <div key={ev.id} style={{ ...cardStyle, display:"flex", alignItems:"center", gap:16 }}>
                  <div style={{ width:44, height:44, borderRadius:12, background:"rgba(255,107,53,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>🎯</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:14, fontWeight:800, marginBottom:3 }}>{ev.title}</div>
                    <div style={{ fontSize:12, color:"rgba(26,26,46,0.45)" }}>📅 {ev.date} · 📍 {ev.location}</div>
                  </div>
                  <button style={{ padding:"7px 14px", background:"rgba(252,70,107,0.08)", color:"#FC466B", border:"1px solid rgba(252,70,107,0.15)", borderRadius:9, fontSize:12, fontWeight:600, cursor:"pointer" }}>
                    Ləğv et
                  </button>
                </div>
              ))}
            </div>
            {MY_EVENTS.length === 0 && (
              <div style={{ textAlign:"center", padding:"48px 0", color:"rgba(26,26,46,0.35)", fontSize:14 }}>
                Hələ heç bir tədbirə qeydiyyat yoxdur.<br/>
                <Link href="/events" style={{ color:"#FF6B35", fontWeight:700, marginTop:8, display:"inline-block" }}>Tədbirlərə bax →</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
 
function Field({ label, children }: { label:string; children:React.ReactNode }) {
  return <div style={{ display:"flex", flexDirection:"column", gap:6 }}><label style={{ fontSize:12, fontWeight:600, color:"rgba(26,26,46,0.55)" }}>{label}</label>{children}</div>;
}
 
const navLinkStyle: React.CSSProperties = { padding:"7px 12px", borderRadius:10, fontSize:13, fontWeight:600, color:"rgba(26,26,46,0.55)" };
const headerCardStyle: React.CSSProperties = { background:"#fff", borderRadius:20, padding:"28px 32px", border:"1px solid rgba(26,26,46,0.07)", boxShadow:"0 2px 16px rgba(26,26,46,0.06)", marginBottom:20, display:"flex", alignItems:"center", justifyContent:"space-between", gap:20 };
const avatarStyle: React.CSSProperties = { width:64, height:64, borderRadius:"50%", background:"linear-gradient(135deg,#FF6B35,#F7931E)", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, fontWeight:900, flexShrink:0 };
const editBtnStyle: React.CSSProperties = { padding:"9px 20px", background:"#1A1A2E", color:"#fff", border:"none", borderRadius:12, fontSize:13, fontWeight:700, cursor:"pointer" };
const tabBtnStyle: React.CSSProperties = { padding:"7px 16px", borderRadius:9, border:"none", fontSize:13, fontWeight:600, color:"rgba(26,26,46,0.5)", background:"transparent", cursor:"pointer" };
const activeTabStyle: React.CSSProperties = { background:"#fff", color:"#1A1A2E", boxShadow:"0 2px 8px rgba(26,26,46,0.1)" };
const cardStyle: React.CSSProperties = { background:"#fff", borderRadius:18, padding:24, border:"1px solid rgba(26,26,46,0.07)", boxShadow:"0 2px 10px rgba(26,26,46,0.04)" };
const inputStyle: React.CSSProperties = { padding:"11px 14px", borderRadius:11, border:"1.5px solid rgba(26,26,46,0.1)", fontSize:14, outline:"none", color:"#1A1A2E", width:"100%" };